// ============================================================
// ContactDrawer — bottom-sheet modal for Add/Edit contact
// ============================================================
import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Modal,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
  Pressable,
} from 'react-native';
import { EmergencyContact } from '../types';
import { validateName, validatePhone } from '../utils/validators';
import { COLORS, SPACING, RADIUS } from '../theme';

interface ContactDrawerProps {
  visible: boolean;
  contact?: EmergencyContact | null; // null = Add, defined = Edit
  onClose: () => void;
  onSave: (name: string, phone: string) => void;
}

export function ContactDrawer({ visible, contact, onClose, onSave }: ContactDrawerProps) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [nameError, setNameError] = useState<string | null>(null);
  const [phoneError, setPhoneError] = useState<string | null>(null);

  useEffect(() => {
    if (visible) {
      setName(contact?.name ?? '');
      setPhone(contact?.phone ?? '');
      setNameError(null);
      setPhoneError(null);
    }
  }, [visible, contact]);

  const handleSave = () => {
    const ne = validateName(name);
    const pe = validatePhone(phone);
    setNameError(ne);
    setPhoneError(pe);
    if (ne || pe) return;
    onSave(name.trim(), phone.trim());
  };

  const isEdit = !!contact;

  return (
    <Modal visible={visible} transparent animationType="slide" onRequestClose={onClose}>
      <Pressable style={styles.overlay} onPress={onClose}>
        <KeyboardAvoidingView
          behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
          style={styles.drawerWrapper}
        >
          <View style={styles.drawer} onStartShouldSetResponder={() => true}>
            <View style={styles.handle} />
            <Text style={styles.title}>{isEdit ? 'Edit Contact' : 'Add Contact'}</Text>

            <Text style={styles.fieldLabel}>NAME *</Text>
            <TextInput
              style={[styles.input, nameError ? styles.inputError : null]}
              placeholder="Full name"
              placeholderTextColor={COLORS.textMuted}
              value={name}
              onChangeText={(t) => { setName(t); setNameError(null); }}
              autoCapitalize="words"
              returnKeyType="next"
            />
            {nameError && <Text style={styles.errorText}>{nameError}</Text>}

            <Text style={styles.fieldLabel}>PHONE *</Text>
            <TextInput
              style={[styles.input, phoneError ? styles.inputError : null]}
              placeholder="e.g. 9876543210 or +1 555 000 0000"
              placeholderTextColor={COLORS.textMuted}
              value={phone}
              onChangeText={(t) => { setPhone(t); setPhoneError(null); }}
              keyboardType="phone-pad"
              returnKeyType="done"
            />
            {phoneError && <Text style={styles.errorText}>{phoneError}</Text>}
            <Text style={styles.hint}>Country code optional</Text>

            <View style={styles.buttons}>
              <TouchableOpacity style={styles.cancelBtn} onPress={onClose}>
                <Text style={styles.cancelText}>Cancel</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.saveBtn} onPress={handleSave}>
                <Text style={styles.saveText}>{isEdit ? 'Save' : 'Add'}</Text>
              </TouchableOpacity>
            </View>
          </View>
        </KeyboardAvoidingView>
      </Pressable>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.6)',
    justifyContent: 'flex-end',
  },
  drawerWrapper: {
    justifyContent: 'flex-end',
  },
  drawer: {
    backgroundColor: COLORS.card,
    borderTopLeftRadius: RADIUS.lg,
    borderTopRightRadius: RADIUS.lg,
    padding: SPACING.lg,
    paddingBottom: SPACING.xl,
    gap: SPACING.sm,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  handle: {
    width: 40,
    height: 4,
    borderRadius: 2,
    backgroundColor: COLORS.textMuted,
    alignSelf: 'center',
    marginBottom: SPACING.sm,
  },
  title: {
    color: COLORS.textPrimary,
    fontSize: 18,
    fontWeight: '700',
    marginBottom: SPACING.sm,
  },
  fieldLabel: {
    color: COLORS.textMuted,
    fontSize: 11,
    fontWeight: '600',
    letterSpacing: 0.8,
    marginTop: SPACING.xs,
  },
  input: {
    backgroundColor: COLORS.surface,
    borderRadius: RADIUS.sm,
    borderWidth: 1,
    borderColor: COLORS.border,
    paddingHorizontal: SPACING.md,
    paddingVertical: 14,
    color: COLORS.textPrimary,
    fontSize: 15,
  },
  inputError: {
    borderColor: COLORS.danger,
  },
  errorText: {
    color: COLORS.danger,
    fontSize: 12,
    marginTop: -SPACING.xs,
  },
  hint: {
    color: COLORS.textMuted,
    fontSize: 11,
    marginTop: -SPACING.xs,
  },
  buttons: {
    flexDirection: 'row',
    gap: SPACING.sm,
    marginTop: SPACING.sm,
  },
  cancelBtn: {
    flex: 1,
    backgroundColor: COLORS.surface,
    borderRadius: RADIUS.md,
    padding: SPACING.md,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  cancelText: {
    color: COLORS.textSecondary,
    fontWeight: '600',
    fontSize: 15,
  },
  saveBtn: {
    flex: 1,
    backgroundColor: COLORS.purple,
    borderRadius: RADIUS.md,
    padding: SPACING.md,
    alignItems: 'center',
  },
  saveText: {
    color: COLORS.white,
    fontWeight: '700',
    fontSize: 15,
  },
});
