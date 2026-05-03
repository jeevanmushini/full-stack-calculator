package com.tentech.scientifccalculator.dtos;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class CalculatorRequest {
    private String operation;
    private double a;
    private double b;
    private double value;
}
