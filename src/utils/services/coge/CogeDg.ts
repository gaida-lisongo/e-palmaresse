import { Coge } from "./Coge";

export class CogeDg extends Coge {
  async dashboardStats() {
    const session = this.getSession();

    return {
      etablissement: session?.etablissement,
      users: 0,
    };
  }
}
