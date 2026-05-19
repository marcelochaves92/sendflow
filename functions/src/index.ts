import { initializeApp } from "firebase-admin/app";
import { getFirestore, Timestamp } from "firebase-admin/firestore";
import { onSchedule } from "firebase-functions/v2/scheduler";
import { logger } from "firebase-functions";

initializeApp();

const db = getFirestore();
const BATCH_SIZE = 500;

const processBatch = async (
  docs: FirebaseFirestore.QueryDocumentSnapshot<FirebaseFirestore.DocumentData>[],
) => {
  if (docs.length === 0) return 0;

  const batch = db.batch();
  const now = Timestamp.now();

  docs.forEach((doc) => {
    batch.update(doc.ref, {
      status: "sent",
      sentAt: now,
      updatedAt: now,
    });
  });

  await batch.commit();
  return docs.length;
};

export const processScheduledMessages = onSchedule(
  {
    schedule: "every 1 minutes",
    timeZone: "America/Sao_Paulo",
  },
  async () => {
    const now = Timestamp.now();
    let totalProcessed = 0;

    try {
      let lastDoc:
        | FirebaseFirestore.QueryDocumentSnapshot<FirebaseFirestore.DocumentData>
        | undefined;

      while (true) {
        let query = db
          .collection("messages")
          .where("status", "==", "scheduled")
          .where("scheduledAt", "<=", now)
          .orderBy("scheduledAt", "asc")
          .limit(BATCH_SIZE);

        if (lastDoc) {
          query = query.startAfter(lastDoc);
        }

        const snapshot = await query.get();
        if (snapshot.empty) break;

        const processed = await processBatch(snapshot.docs);
        totalProcessed += processed;
        lastDoc = snapshot.docs[snapshot.docs.length - 1];

        if (snapshot.size < BATCH_SIZE) break;
      }

      if (totalProcessed > 0) {
        logger.info(`Processed ${totalProcessed} scheduled message(s)`);
      }
    } catch (error) {
      logger.error("Failed to process scheduled messages", error);
      throw error;
    }
  },
);
