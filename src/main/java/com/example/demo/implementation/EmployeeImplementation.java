package com.example.demo.implementation;

import java.util.List;
import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.example.demo.entity.EmployeeEntity;
import com.example.demo.repository.EmployeeRepository;
import com.example.demo.service.EmployeeService;

@Service
public class EmployeeImplementation implements EmployeeService {

    @Autowired
    private EmployeeRepository employeeRepository;

    @Override
    public List<EmployeeEntity> getEmployeeAllDetails() {
        return employeeRepository.findAll();
    }

    @Override
    public EmployeeEntity getEmployeeDetailsById(int id) {
        return employeeRepository.findById(id).orElse(null);
    }

    @Override
    public boolean deleteEmployeeDetailsById(int id) {
        if (employeeRepository.existsById(id)) {
            employeeRepository.deleteById(id);
            return true;
        }
        return false;
    }

    @Override
    public EmployeeEntity postEmployeeDetails(EmployeeEntity entity) {
        return employeeRepository.save(entity);
    }

    @Override
    public EmployeeEntity updateEmployeeDetailsById(int id, EmployeeEntity entity) {
        Optional<EmployeeEntity> existingOpt = employeeRepository.findById(id);
        if (existingOpt.isEmpty()) {
            return null;
        }
        EmployeeEntity existing = existingOpt.get();
        if (entity.getEmpName() != null) {
            existing.setEmpName(entity.getEmpName());
        }
        if (entity.getEmpAge() != null) {
            existing.setEmpAge(entity.getEmpAge());
        }
        if (entity.getEmpEmail() != null) {
            existing.setEmpEmail(entity.getEmpEmail());
        }
        if (entity.getEmpPhone() != null) {
            existing.setEmpPhone(entity.getEmpPhone());
        }
        if (entity.getEmpDept() != null) {
            existing.setEmpDept(entity.getEmpDept());
        }
        return employeeRepository.save(existing);
    }

    @Override
    public EmployeeEntity updateEmployeeAllDetailsById(int id, EmployeeEntity entity) {
        Optional<EmployeeEntity> existingOpt = employeeRepository.findById(id);
        if (existingOpt.isEmpty()) {
            return null;
        }
        EmployeeEntity existing = existingOpt.get();
        existing.setEmpName(entity.getEmpName());
        existing.setEmpAge(entity.getEmpAge());
        existing.setEmpEmail(entity.getEmpEmail());
        existing.setEmpPhone(entity.getEmpPhone());
        existing.setEmpDept(entity.getEmpDept());
        return employeeRepository.save(existing);
    }

    @Override
    public List<EmployeeEntity> searchEmployeeByName(String name) {
        return employeeRepository.findByEmpNameContainingIgnoreCase(name);
    }
}