package com.compliance.masking;

import org.junit.jupiter.api.Test;

import static org.junit.jupiter.api.Assertions.assertEquals;

class MaskingStrategyTest {

    private final AccountNumberMasker accountMasker = new AccountNumberMasker('X', 4);
    private final IfscMasker ifscMasker = new IfscMasker('X', 4);

    @Test
    void accountNumber_preservesLastFourAndSeparators() {
        assertEquals("XXXX-XXXX-9012", accountMasker.mask("1234-5678-9012"));
        assertEquals("XXXX XXXX 5678", accountMasker.mask("1234 5678 5678"));
    }

    @Test
    void ifsc_preservesBankPrefix() {
        assertEquals("SBINXXXXXXX", ifscMasker.mask("SBIN0004321"));
    }

    @Test
    void emptyInputsHandledSafely() {
        assertEquals("", accountMasker.mask(""));
        assertEquals("", ifscMasker.mask(""));
    }
}
