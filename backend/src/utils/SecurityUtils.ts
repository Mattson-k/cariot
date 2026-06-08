import crypto from 'crypto';

const ALGORITHM = 'aes-256-gcm';
const IV_LENGTH = 12;
const AUTH_TAG_LENGTH = 16;

function getKey(): Buffer {
  const secret = process.env.ENCRYPTION_KEY;
  if (process.env.NODE_ENV === 'production' && (!secret || secret.length < 32)) {
    throw new Error('ENCRYPTION_KEY must be at least 32 characters in production');
  }
  return crypto.scryptSync(secret ?? 'development-only-secret', 'cariot-encryption-v1', 32);
}

export class SecurityUtils {
  /**
   * Encrypts sensitive PHI/PII data.
   * Returns a string in the format: iv:authTag:encryptedData
   */
  static encrypt(text: string): string {
    const iv = crypto.randomBytes(IV_LENGTH);
    const cipher = crypto.createCipheriv(ALGORITHM, getKey(), iv);
    
    let encrypted = cipher.update(text, 'utf8', 'hex');
    encrypted += cipher.final('hex');
    
    const authTag = cipher.getAuthTag().toString('hex');
    
    return `${iv.toString('hex')}:${authTag}:${encrypted}`;
  }

  /**
   * Decrypts sensitive data.
   */
  static decrypt(encryptedText: string): string {
    const [ivHex, authTagHex, encryptedDataHex] = encryptedText.split(':');
    if (
      !ivHex ||
      !authTagHex ||
      !encryptedDataHex ||
      Buffer.from(ivHex, 'hex').length !== IV_LENGTH ||
      Buffer.from(authTagHex, 'hex').length !== AUTH_TAG_LENGTH
    ) {
      throw new Error('Invalid encrypted payload');
    }
    
    const iv = Buffer.from(ivHex, 'hex');
    const authTag = Buffer.from(authTagHex, 'hex');
    const decipher = crypto.createDecipheriv(ALGORITHM, getKey(), iv);
    
    decipher.setAuthTag(authTag);
    
    let decrypted = decipher.update(encryptedDataHex, 'hex', 'utf8');
    decrypted += decipher.final('utf8');
    
    return decrypted;
  }

  /**
   * Simple audit logger for compliance tracking.
   */
  static logAccess(userId: string, action: string, resourceId: string) {
    const timestamp = new Date().toISOString();
    console.log(`[AUDIT LOG] [${timestamp}] User: ${userId} | Action: ${action} | Resource: ${resourceId}`);
    // In production, this would be written to a secure, immutable database/file.
  }
}
