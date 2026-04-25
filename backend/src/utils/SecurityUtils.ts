import crypto from 'crypto';

const ALGORITHM = 'aes-256-gcm';
const IV_LENGTH = 12;
const TAG_LENGTH = 16;
const KEY = crypto.scryptSync(process.env.ENCRYPTION_KEY || 'default-secret-key-change-me', 'salt', 32);

export class SecurityUtils {
  /**
   * Encrypts sensitive PHI/PII data.
   * Returns a string in the format: iv:authTag:encryptedData
   */
  static encrypt(text: string): string {
    const iv = crypto.randomBytes(IV_LENGTH);
    const cipher = crypto.createCipheriv(ALGORITHM, KEY, iv);
    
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
    
    const iv = Buffer.from(ivHex, 'hex');
    const authTag = Buffer.from(authTagHex, 'hex');
    const decipher = crypto.createDecipheriv(ALGORITHM, KEY, iv);
    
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
