package com.tentech.scientifccalculator.controllers;

import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.tentech.scientifccalculator.dtos.CalculatorRequest;

@RestController
@RequestMapping("/api/calc")
public class CalculatorController {
    @PostMapping
    public double calculate(@RequestBody CalculatorRequest req){
        switch (req.getOperation()) {
            case "add": return req.getA() + req.getB();
            case "min": return req.getA() - req.getB();
            case "mul": return req.getA() * req.getB();
            case "div": return req.getA() / req.getB();
            case "sin": return Math.sin(Math.toRadians(req.getValue()));
            case "cos": return Math.cos(Math.toRadians(req.getValue()));
            case "tan": return Math.tan(Math.toRadians(req.getValue()));
            case "sqrt": return Math.sqrt(req.getValue());
            case "pow": return Math.pow(req.getA(), req.getB());
        
            default: throw new RuntimeException("Invalid operation");
        }
    }
}
