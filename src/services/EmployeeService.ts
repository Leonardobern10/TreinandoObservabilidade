import { employeeData } from "../data/employeeData"

export const allEmployes = async () => {
    return employeeData;
}

export const employeeById = async (id: number) => {
    const employee = employeeData[Number(id)];
    return employee;
}

export const employeeByNome = async (nome: string) => {
     const employee = employeeData.filter((el) => el.nome === nome);
     return employee;
}