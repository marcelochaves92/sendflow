set -euo pipefail

ROOT="$(cd "$(dirname "$0")/.." && pwd)"
cd "${ROOT}"

resolve_project_id() {
  if [[ -n "${1:-}" ]]; then
    echo "$1"
    return
  fi

  if [[ -n "${FIREBASE_PROJECT:-}" ]]; then
    echo "${FIREBASE_PROJECT}"
    return
  fi

  if [[ -n "${GCP_PROJECT_ID:-}" ]]; then
    echo "${GCP_PROJECT_ID}"
    return
  fi

  if [[ -f ".firebaserc" ]]; then
    local from_file
    from_file="$(python3 -c "import json; print(json.load(open('.firebaserc'))['projects']['default'])" 2>/dev/null || true)"
    if [[ -n "${from_file}" ]]; then
      echo "${from_file}"
      return
    fi
  fi

  echo ""
}

if ! command -v gcloud >/dev/null 2>&1; then
  echo "gcloud não encontrado. Instale: https://cloud.google.com/sdk/docs/install"
  exit 1
fi

PROJECT_ID="$(resolve_project_id "${1:-}")"

if [[ -z "${PROJECT_ID}" ]]; then
  echo "Informe o ID do projeto Firebase:"
  echo "  cp .firebaserc.example .firebaserc"
  echo "  npx -y firebase-tools@latest use --add SEU-PROJECT-ID"
  echo "  ./scripts/setup-gcp-iam.sh"
  echo "  ou: ./scripts/setup-gcp-iam.sh SEU-PROJECT-ID"
  exit 1
fi

echo "→ Resolvendo projeto: ${PROJECT_ID}"
gcloud config set project "${PROJECT_ID}" >/dev/null

PROJECT_NUMBER="${GCP_PROJECT_NUMBER:-}"
if [[ -z "${PROJECT_NUMBER}" ]]; then
  PROJECT_NUMBER="$(gcloud projects describe "${PROJECT_ID}" --format='value(projectNumber)')"
fi

if [[ -z "${PROJECT_NUMBER}" ]]; then
  echo "Não foi possível obter o project number de ${PROJECT_ID}"
  exit 1
fi

CLOUD_BUILD_SA="${PROJECT_NUMBER}@cloudbuild.gserviceaccount.com"
COMPUTE_SA="${PROJECT_NUMBER}-compute@developer.gserviceaccount.com"

echo "→ Project number: ${PROJECT_NUMBER}"
echo "→ Cloud Build SA: ${CLOUD_BUILD_SA}"
echo "→ Compute SA: ${COMPUTE_SA}"

echo "→ Habilitando APIs..."
APIS=(
  cloudbuild.googleapis.com
  cloudfunctions.googleapis.com
  run.googleapis.com
  artifactregistry.googleapis.com
  cloudscheduler.googleapis.com
  eventarc.googleapis.com
)
for api in "${APIS[@]}"; do
  gcloud services enable "${api}" --quiet
done

grant_role() {
  local member=$1
  local role=$2
  echo "  + ${role} → ${member}"
  gcloud projects add-iam-policy-binding "${PROJECT_ID}" \
    --member="${member}" \
    --role="${role}" \
    --quiet >/dev/null
}

echo "→ Papéis na conta Cloud Build..."
BUILD_ROLES=(
  roles/cloudbuild.builds.builder
  roles/logging.logWriter
  roles/artifactregistry.writer
  roles/storage.objectViewer
  roles/cloudfunctions.developer
)
for role in "${BUILD_ROLES[@]}"; do
  grant_role "serviceAccount:${CLOUD_BUILD_SA}" "${role}"
done

echo "→ Papéis na conta Compute default..."
COMPUTE_ROLES=(
  roles/cloudbuild.builds.builder
  roles/storage.objectViewer
  roles/artifactregistry.writer
)
for role in "${COMPUTE_ROLES[@]}"; do
  grant_role "serviceAccount:${COMPUTE_SA}" "${role}"
done

echo ""
echo "✓ IAM configurado para ${PROJECT_ID}"
echo "  Próximo passo:"
echo "    npm run build:functions"
echo "    npx -y firebase-tools@latest deploy --only functions,firestore:indexes"
