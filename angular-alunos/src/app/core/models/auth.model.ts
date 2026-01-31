export interface LoginRequest {
  sNome: string;
  sSenha: string;
}

export interface LoginResponse {
  bSucesso: boolean;
  sToken: string;
  sMensagem: string;
}
