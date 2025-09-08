class RouterConfig {
  #Index = '/';
  #Login = '/login';
  #NotFound = '*';

  get index() {
    return this.#Index;
  }

  get login() {
    return this.#Login;
  }

  get notFound() {
    return this.#NotFound;
  }
}

export const routerConfig = new RouterConfig();
