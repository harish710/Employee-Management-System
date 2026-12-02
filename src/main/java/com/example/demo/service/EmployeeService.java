package com.example.demo.service;

import java.util.List;

import com.example.demo.entity.EmployeeEntity;

public interface EmployeeService {
    List<EmployeeEntity> getEmployeeAllDetails();
    EmployeeEntity getEmployeeDetailsById(int id);
    boolean deleteEmployeeDetailsById(int id);
    EmployeeEntity postEmployeeDetails(EmployeeEntity entity);
    EmployeeEntity updateEmployeeDetailsById(int id, EmployeeEntity entity);
    EmployeeEntity updateEmployeeAllDetailsById(int id, EmployeeEntity entity);
    List<EmployeeEntity> searchEmployeeByName(String name);
}