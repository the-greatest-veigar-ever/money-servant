import { useState, useEffect, useCallback } from 'react';
import { db, COLLECTION_PREFIX } from '../firebase';
import { doc, onSnapshot, setDoc, updateDoc } from 'firebase/firestore';
import { useAuth } from '../context/AuthContext';

const useFirestore = () => {
    const { currentUser } = useAuth();
    const [data, setData] = useState({
        transactions: [],
        currency: 'VND',
        budgetLimit: 0,
        compactMode: true
    });
    const [loading, setLoading] = useState(true);

    // Use prefixed collection name (dev_users in dev, users in prod)
    const collectionName = `${COLLECTION_PREFIX}users`;

    useEffect(() => {
        if (!currentUser) {
            setLoading(false);
            return;
        }

        const userDocRef = doc(db, collectionName, currentUser.uid);

        // Safety timeout in case Firestore hangs
        const timeoutId = setTimeout(() => {
            console.warn("Firestore snapshot timed out, forcing load.");
            setLoading(false);
        }, 5000);

        const unsubscribe = onSnapshot(userDocRef, (docSnap) => {
            clearTimeout(timeoutId); // Clear timeout on success
            if (docSnap.exists()) {
                setData(docSnap.data());
            } else {
                // Initialize new user data
                const initialData = {
                    transactions: [],
                    currency: 'VND',
                    budgetLimit: 0,
                    compactMode: true,
                    privacyMode: true,
                    pin: null,
                    settings: {
                        lockTimeout: 0, // 0 = immediate
                        pinLength: 6
                    }
                };
                setDoc(userDocRef, initialData);
                setData(initialData);
            }
            setLoading(false);
        }, (error) => {
            clearTimeout(timeoutId);
            console.error("Error fetching data:", error);
            setLoading(false);
        });

        return () => {
            unsubscribe();
            clearTimeout(timeoutId);
        };
    }, [currentUser, collectionName]);

    const updateData = useCallback(async (newData) => {
        if (!currentUser) return;
        const userDocRef = doc(db, collectionName, currentUser.uid);
        try {
            // Use setDoc with merge: true to create if missing and update if exists
            await setDoc(userDocRef, newData, { merge: true });
        } catch (error) {
            console.error("Error updating data:", error);
            alert("Failed to save data! Please check your internet or Firestore Rules.\n\nError: " + error.message);
        }
    }, [currentUser, collectionName]);

    return { data, updateData, loading };
};

export default useFirestore;
