import { Model } from "./Model";
import { Student, Parcours } from "@/types";

export class StudentModel extends Model<Student> {
  constructor() {
    super("/api/students");
  }

  async findByMatricule(matricule: string): Promise<Student> {
    return await this.request(`/matricule/${matricule}`);
  }
}

export class ParcoursModel extends Model<Parcours> {
  constructor() {
    super("/api/parcours");
  }

  // Méthode pour obtenir le parcours complet d'un étudiant spécifique
  async getStudentHistory(studentId: string): Promise<Parcours[]> {
    return await this.readByCritere("student" as any, studentId);
  }
}
