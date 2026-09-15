import {MOCK_PROBLEMS} from "@pages/sample/data/problem/mockProblems.js";

let inMemoryProblems = [...MOCK_PROBLEMS];

export const getProblems = async () => {
    await new Promise((resolve) => setTimeout(resolve, 200));
    return [...inMemoryProblems];
};

export const getProblemDetail = async (id) => {
    await new Promise((resolve) => setTimeout(resolve, 200));
    const found = inMemoryProblems.find((p) => String(p.id) === String(id));
    if (!found) {
        throw new Error("Không tìm thấy bài tập");
    }
    return found;
};

export const saveProblem = async (problemData) => {
    await new Promise((resolve) => setTimeout(resolve, 300));
    if (problemData.id) {
        inMemoryProblems = inMemoryProblems.map((p) => (String(p.id) === String(problemData.id) ? {...p, ...problemData, updatedAt: "Vừa xong"} : p));
        return problemData;
    }
    const newProblem = {
        ...problemData,
        id: String(Date.now()),
        updatedAt: "Vừa xong"
    };
    inMemoryProblems.unshift(newProblem);
    return newProblem;
};

export const deleteProblem = async (id) => {
    await new Promise((resolve) => setTimeout(resolve, 200));
    inMemoryProblems = inMemoryProblems.filter((p) => String(p.id) !== String(id));
    return {success: true, id};
};
