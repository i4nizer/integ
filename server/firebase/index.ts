import json from "~~/firebase.json"
import { cert, initializeApp, ServiceAccount } from "firebase-admin/app"
import { getFirestore } from "firebase-admin/firestore"

//

const account: ServiceAccount = {
    projectId: json.project_id,
    privateKey: json.private_key,
    clientEmail: json.client_email,
}

const app = initializeApp({ credential: cert(account) })
const db = getFirestore(app)

//

export default { db }
