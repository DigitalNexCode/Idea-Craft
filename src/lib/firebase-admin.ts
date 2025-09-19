
import * as admin from 'firebase-admin';
import type { Auth } from 'firebase-admin/auth';

let auth: Auth | undefined;

const hasFirebaseAdminConfig =
  process.env.FIREBASE_PROJECT_ID &&
  process.env.FIREBASE_CLIENT_EMAIL &&
  process.env.FIREBASE_PRIVATE_KEY;

if (hasFirebaseAdminConfig) {
    if (admin.apps.length === 0) {
        try {
            admin.initializeApp({
                credential: admin.credential.cert({
                    projectId: process.env.FIREBASE_PROJECT_ID,
                    clientEmail: process.env.FIREBASE_CLIENT_EMAIL,
                    privateKey: process.env.FIREBASE_PRIVATE_KEY?.replace(/\\n/g, '\n'),
                }),
            });
            auth = admin.auth();
        } catch (error) {
            console.error('Firebase admin initialization error', error);
        }
    } else {
        auth = admin.auth();
    }
} else {
    console.warn("Firebase Admin SDK not initialized. Missing environment variables: FIREBASE_PROJECT_ID, FIREBASE_CLIENT_EMAIL, FIREBASE_PRIVATE_KEY");
}

export { auth };
