package com.bank.compliance.masking;

import com.compliance.masking.AccountNumberMasker;
import com.compliance.masking.IfscMasker;
import com.compliance.masking.MaskingStrategy;
import org.springframework.stereotype.Service;

@Service
public class MaskingService {

    private final AccountNumberMasker accountNumberMasker = new AccountNumberMasker('X', 4);
    private final IfscMasker ifscMasker = new IfscMasker('X', 4);

    public String mask(String type, String value) {
        MaskingStrategy strategy = resolveStrategy(type);
        return strategy.mask(value);
    }

    private MaskingStrategy resolveStrategy(String type) {
        if (type == null) {
            throw new IllegalArgumentException("Mask type is required");
        }
        return switch (type.toLowerCase()) {
            case "account" -> accountNumberMasker;
            case "ifsc" -> ifscMasker;
            default -> throw new IllegalArgumentException("Unsupported mask type: " + type);
        };
    }
}
