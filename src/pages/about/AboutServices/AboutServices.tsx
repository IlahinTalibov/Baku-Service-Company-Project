
import { AboutProvider } from "../aboutProvider/AboutProvider";

export default class AboutServices {
  static async allAbout() {
    const res = await AboutProvider.getAbout();
    return res
  }
}