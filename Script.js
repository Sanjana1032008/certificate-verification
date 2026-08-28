// Import Firebase functions
import { initializeApp } from
    "https://www.gstatic.com/firebasejs/12.8.0/firebase-app.js";

import {
    getFirestore,
    doc,
    getDoc
} from
    "https://www.gstatic.com/firebasejs/12.8.0/firebase-firestore.js";


// Firebase configuration
const firebaseConfig = {
    apiKey: "AIzaSyAeeXI0GcAmDxYHeA5XVtgBVVv_QcWLtjg",
    authDomain: "certicheck-e6317.firebaseapp.com",
    projectId: "certicheck-e6317",
    storageBucket: "certicheck-e6317.firebasestorage.app",
    messagingSenderId: "449700753682",
    appId: "1:449700753682:web:e92a23fa02a71e583783cb"
};


// Initialize Firebase
const app = initializeApp(firebaseConfig);


// Connect to Firestore
const db = getFirestore(app);


// Certificate verification function
window.verifyCertificate = async function () {

    const certificateId = document
        .getElementById("certificateId")
        .value
        .trim()
        .toUpperCase();

    const result = document.getElementById("result");


    // Check empty input
    if (certificateId === "") {
        result.innerHTML = `
            <p style="color: orange;">
                ⚠️ Please enter a Certificate ID.
            </p>
        `;
        return;
    }


    // Show loading message
    result.innerHTML = `
        <p>🔍 Checking certificate...</p>
    `;


    try {

        // Search Firestore
        const certificateRef = doc(
            db,
            "certificates",
            certificateId
        );

        const certificateSnap = await getDoc(certificateRef);


        // Certificate found
        if (certificateSnap.exists()) {

            const certificate = certificateSnap.data();

            result.innerHTML = `
                <div style="color: green;">

                    <h2>✅ Certificate Verified!</h2>

                    <p>
                        <strong>Name:</strong>
                        ${certificate.Name || "Not available"}
                    </p>

                    <p>
                        <strong>Program/Course:</strong>
                        ${certificate.Program || certificate.Course || "Not available"}
                    </p>

                    <p>
                        <strong>Organization:</strong>
                        ${certificate.Organization || "Not available"}
                    </p>

                    <p>
                        <strong>Issue Date:</strong>
                        ${certificate.IssueDate || "Not available"}
                    </p>

                    <p>
                        <strong>Status:</strong>
                        ${certificate.Status || "Valid"} ✅
                    </p>

                </div>
            `;

        } else {

            // Certificate not found
            result.innerHTML = `
                <div style="color: red;">

                    <h2>❌ Certificate Not Found</h2>

                    <p>
                        This Certificate ID does not exist in
                        the verification database.
                    </p>

                </div>
            `;
        }

    } catch (error) {

        console.error(error);

        result.innerHTML = `
            <div style="color: red;">

                <h2>⚠️ Error</h2>

                <p>
                    Unable to connect to the certificate database.
                </p>

            </div>
        `;
    }
};