// ============================================================
// ContactCard — contact row with call/message/edit/delete actions
// ============================================================
import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { EmergencyContact } from '../types';
import { COLORS, SPACING, RADIUS } from '../theme';
import { dialNumber, openSMSComposer } from '../services/sosService';

interface ContactCardProps {
  contact: EmergencyContact;
  editMode: boolean;
  onEdit: (contact: EmergencyContact) => void;
  onDelete: (id: string) => void;
}

export function ContactCard({ contact, editMode, onEdit, onDelete }: ContactCardProps) {
  return (
    <View style={styles.card}>
      <View style={styles.avatar}>
        <Text style={styles.avatarText}>{contact.name.charAt(0).toUpperCase()}</Text>
      </View>
      <View style={styles.info}>
        <Text style={styles.name} numberOfLines={1}>{contact.name}</Text>
        <Text style={styles.phone} numberOfLines={1}>{contact.phone}</Text>
      </View>
      <View style={styles.actions}>
        {editMode ? (
          <>
            <TouchableOpacity
              style={[styles.actionBtn, styles.editBtn]}
              onPress={() => onEdit(contact)}
              accessibilityLabel={`Edit ${contact.name}`}
            >
              <Text style={styles.editBtnText}>✏</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.actionBtn, styles.deleteBtn]}
              onPress={() => onDelete(contact.id)}
              accessibilityLabel={`Delete ${contact.name}`}
            >
              <Text style={styles.deleteBtnText}>🗑</Text>
            </TouchableOpacity>
          </>
        ) : (
          <>
            <TouchableOpacity
              style={[styles.actionBtn, styles.messageBtn]}
              onPress={() => openSMSComposer(contact.phone)}
              accessibilityLabel={`Message ${contact.name}`}
            >
              <Text style={styles.actionBtnText}>💬</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.actionBtn, styles.callBtn]}
              onPress={() => dialNumber(contact.phone)}
              accessibilityLabel={`Call ${contact.name}`}
            >
              <Text style={styles.actionBtnText}>📞</Text>
            </TouchableOpacity>
          </>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.card,
    borderRadius: RADIUS.md,
    padding: SPACING.md,
    gap: SPACING.sm,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  avatar: {
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: COLORS.purpleDim,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: {
    color: COLORS.purpleLight,
    fontSize: 18,
    fontWeight: '700',
  },
  info: {
    flex: 1,
  },
  name: {
    color: COLORS.textPrimary,
    fontSize: 15,
    fontWeight: '600',
  },
  phone: {
    color: COLORS.textSecondary,
    fontSize: 13,
    marginTop: 2,
  },
  actions: {
    flexDirection: 'row',
    gap: SPACING.xs,
  },
  actionBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  actionBtnText: {
    fontSize: 18,
  },
  messageBtn: {
    backgroundColor: COLORS.purpleDim,
  },
  callBtn: {
    backgroundColor: '#145A32',
  },
  editBtn: {
    backgroundColor: COLORS.surface,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  editBtnText: {
    fontSize: 16,
  },
  deleteBtn: {
    backgroundColor: COLORS.dangerDim,
    borderWidth: 1,
    borderColor: COLORS.danger,
  },
  deleteBtnText: {
    fontSize: 16,
  },
});
