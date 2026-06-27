// ============================================================
// ContactsScreen — emergency contacts CRUD
// ============================================================
import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  FlatList,
  TouchableOpacity,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { ContactCard } from '../components/ContactCard';
import { ContactDrawer } from '../components/ContactDrawer';
import { useContacts } from '../hooks/useContacts';
import { EmergencyContact } from '../types';
import { COLORS, SPACING, RADIUS } from '../theme';
import { RootStackParamList } from '../navigation/types';

type Nav = NativeStackNavigationProp<RootStackParamList, 'Contacts'>;

export function ContactsScreen() {
  const navigation = useNavigation<Nav>();
  const { contacts, addContact, updateContact, deleteContact } = useContacts();
  const [editMode, setEditMode] = useState(false);
  const [drawerVisible, setDrawerVisible] = useState(false);
  const [editingContact, setEditingContact] = useState<EmergencyContact | null>(null);

  const openAdd = () => {
    setEditingContact(null);
    setDrawerVisible(true);
  };

  const openEdit = (contact: EmergencyContact) => {
    setEditingContact(contact);
    setDrawerVisible(true);
  };

  const handleSave = async (name: string, phone: string) => {
    if (editingContact) {
      await updateContact(editingContact.id, { name, phone });
    } else {
      await addContact(name, phone);
    }
    setDrawerVisible(false);
  };

  return (
    <SafeAreaView style={styles.safe}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity
          style={styles.backBtn}
          onPress={() => navigation.goBack()}
          accessibilityLabel="Back"
        >
          <Text style={styles.backArrow}>←</Text>
        </TouchableOpacity>
        <Text style={styles.title}>Emergency Contacts</Text>
        <View style={styles.headerActions}>
          <TouchableOpacity
            style={[styles.headerBtn, editMode && styles.headerBtnActive]}
            onPress={() => setEditMode((v) => !v)}
            accessibilityLabel={editMode ? 'Done editing' : 'Edit contacts'}
          >
            <Text style={styles.headerBtnText}>✏</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.headerBtn, styles.addBtn]}
            onPress={openAdd}
            accessibilityLabel="Add contact"
          >
            <Text style={styles.addBtnText}>+</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Contacts list */}
      {contacts.length === 0 ? (
        <View style={styles.emptyState}>
          <Text style={styles.emptyIcon}>👥</Text>
          <Text style={styles.emptyTitle}>No contacts yet</Text>
          <Text style={styles.emptyText}>
            Add emergency contacts who will be notified when you send an SOS alert.
          </Text>
          <TouchableOpacity style={styles.addFirstBtn} onPress={openAdd}>
            <Text style={styles.addFirstBtnText}>+ Add Contact</Text>
          </TouchableOpacity>
        </View>
      ) : (
        <FlatList
          data={contacts}
          keyExtractor={(c) => c.id}
          renderItem={({ item }) => (
            <ContactCard
              contact={item}
              editMode={editMode}
              onEdit={openEdit}
              onDelete={deleteContact}
            />
          )}
          contentContainerStyle={styles.list}
          ItemSeparatorComponent={() => <View style={{ height: SPACING.sm }} />}
          showsVerticalScrollIndicator={false}
        />
      )}

      {/* Add/Edit drawer */}
      <ContactDrawer
        visible={drawerVisible}
        contact={editingContact}
        onClose={() => setDrawerVisible(false)}
        onSave={handleSave}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.md,
    gap: SPACING.sm,
  },
  backBtn: {
    width: 40,
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
  },
  backArrow: {
    color: COLORS.textPrimary,
    fontSize: 22,
  },
  title: {
    flex: 1,
    color: COLORS.textPrimary,
    fontSize: 18,
    fontWeight: '700',
  },
  headerActions: {
    flexDirection: 'row',
    gap: SPACING.xs,
  },
  headerBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: COLORS.card,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  headerBtnActive: {
    borderColor: COLORS.emergency,
    backgroundColor: COLORS.dangerDim,
  },
  headerBtnText: {
    fontSize: 16,
    color: COLORS.textPrimary,
  },
  addBtn: {
    backgroundColor: COLORS.purple,
    borderColor: COLORS.purple,
  },
  addBtnText: {
    fontSize: 20,
    color: COLORS.white,
    fontWeight: '700',
  },
  list: {
    padding: SPACING.md,
  },
  emptyState: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: SPACING.xl,
    gap: SPACING.md,
  },
  emptyIcon: {
    fontSize: 48,
    opacity: 0.3,
  },
  emptyTitle: {
    color: COLORS.textPrimary,
    fontSize: 18,
    fontWeight: '700',
  },
  emptyText: {
    color: COLORS.textSecondary,
    fontSize: 14,
    textAlign: 'center',
    lineHeight: 20,
  },
  addFirstBtn: {
    backgroundColor: COLORS.purple,
    borderRadius: RADIUS.md,
    paddingVertical: SPACING.md,
    paddingHorizontal: SPACING.xl,
  },
  addFirstBtnText: {
    color: COLORS.white,
    fontSize: 15,
    fontWeight: '700',
  },
});
