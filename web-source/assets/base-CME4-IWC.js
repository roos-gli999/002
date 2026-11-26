import { e8 as r, ea as i, eb as s } from "./index-0evPGM2y.js";
import { BiometryError as o } from "./index-YYWR4876.js";
class m extends r {
  async authenticate(t) {
    try {
      await this.internalAuthenticate(t);
    } catch (e) {
      throw e instanceof i ? new o(e.message, e.code) : e;
    }
  }
  async addResumeListener(t) {
    return s.addListener("appStateChange", ({ isActive: e }) => {
      e &&
        this.checkBiometry()
          .then((a) => {
            t(a);
          })
          .catch(console.error);
    });
  }
}
export { m as B };
