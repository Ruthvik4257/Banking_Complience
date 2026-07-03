package com.compliance.masking;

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
