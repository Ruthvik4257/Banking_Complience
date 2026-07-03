package com.compliance.masking;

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
}
