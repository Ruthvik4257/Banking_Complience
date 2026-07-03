export const JAVA_SOURCE = `package com.compliance.masking;

// ── Strategy Interface ──────────────────────────────────────
public interface MaskingStrategy {
    String mask(String input);
}

// ── Abstract Base ───────────────────────────────────────────
public abstract class AbstractMasker implements MaskingStrategy {
    protected final char maskChar;

    protected AbstractMasker(char maskChar) {
        this.maskChar = maskChar;
    }

    protected boolean isAlphanumeric(char ch) {
        return Character.isLetterOrDigit(ch);
    }
}

// ── Account Number Masker (backward traversal) ──────────────
public class AccountNumberMasker extends AbstractMasker {
    private final int revealCount;

    public AccountNumberMasker(char maskChar, int revealCount) {
        super(maskChar);
        this.revealCount = revealCount;
    }

    @Override
    public String mask(String input) {
        if (input == null) return "";
        char[] chars = input.toCharArray();
        int revealedNumCount = 0;

        for (int i = chars.length - 1; i >= 0; i--) {
            if (isAlphanumeric(chars[i])) {
                if (revealedNumCount >= revealCount) {
                    chars[i] = maskChar;
                } else {
                    revealedNumCount++;
                }
            }
        }
        return new String(chars);
    }
}

// ── IFSC Masker (forward traversal) ─────────────────────────
public class IfscMasker extends AbstractMasker {
    private final int prefixLength;

    public IfscMasker(char maskChar, int prefixLength) {
        super(maskChar);
        this.prefixLength = prefixLength;
    }

    @Override
    public String mask(String input) {
        if (input == null) return "";
        char[] chars = input.toCharArray();
        int revealedNumCount = 0;

        for (int i = 0; i < chars.length; i++) {
            if (isAlphanumeric(chars[i])) {
                if (revealedNumCount >= prefixLength) {
                    chars[i] = maskChar;
                } else {
                    revealedNumCount++;
                }
            }
        }
        return new String(chars);
    }
}`;
