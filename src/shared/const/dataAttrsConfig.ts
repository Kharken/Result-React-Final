export class DataAttrsConfig {
  #inputText = 'input:text';
  #inputTextArea = 'input:textarea';

  get titleDataSet() {
    return this.#inputText;
  }

  get contentDataSet() {
    return this.#inputTextArea;
  }
}

export const dataAttrsConfig = new DataAttrsConfig();
