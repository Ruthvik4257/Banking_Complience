package com.compliance.masking;

public abstract class AbstractMasker implements MaskingStrategy {
    protected final char maskChar;

    protected AbstractMasker(char maskChar) {
        this.maskChar = maskChar;
    }

    protected boolean isAlphanumeric(char ch) {
        return Character.isLetterOrDigit(ch);
    }
}
