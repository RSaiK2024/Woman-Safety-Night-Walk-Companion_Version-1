// ============================================================
// useContacts hook — CRUD for emergency contacts
// ============================================================
import { useState, useEffect, useCallback } from 'react';
import { EmergencyContact } from '../types';
import { storageGet, storageSet, STORAGE_KEYS } from '../services/storageService';

function generateId(): string {
  return `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}

export function useContacts() {
  const [contacts, setContacts] = useState<EmergencyContact[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    storageGet<EmergencyContact[]>(STORAGE_KEYS.CONTACTS).then((saved) => {
      if (saved) setContacts(saved);
      setLoading(false);
    });
  }, []);

  const persist = useCallback(async (updated: EmergencyContact[]) => {
    setContacts(updated);
    await storageSet(STORAGE_KEYS.CONTACTS, updated);
  }, []);

  const addContact = useCallback(
    async (name: string, phone: string, relationship?: string) => {
      const contact: EmergencyContact = {
        id: generateId(),
        name: name.trim(),
        phone: phone.trim(),
        relationship: relationship?.trim(),
      };
      await persist([...contacts, contact]);
    },
    [contacts, persist]
  );

  const updateContact = useCallback(
    async (id: string, updates: Partial<Omit<EmergencyContact, 'id'>>) => {
      const updated = contacts.map((c) =>
        c.id === id ? { ...c, ...updates } : c
      );
      await persist(updated);
    },
    [contacts, persist]
  );

  const deleteContact = useCallback(
    async (id: string) => {
      await persist(contacts.filter((c) => c.id !== id));
    },
    [contacts, persist]
  );

  return { contacts, loading, addContact, updateContact, deleteContact };
}
