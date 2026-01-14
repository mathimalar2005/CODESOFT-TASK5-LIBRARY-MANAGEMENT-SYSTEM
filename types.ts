
export enum BookStatus {
  IN_VAULT = 'IN_VAULT',
  EXTRACTED = 'EXTRACTED'
}

export interface Book {
  id: string;
  title: string;
  author: string;
  status: BookStatus;
}

export enum AppState {
  BOOTING = 'BOOTING',
  MAIN_MENU = 'MAIN_MENU',
  VIEW_VAULT = 'VIEW_VAULT',
  ADD_TOME = 'ADD_TOME',
  EXTRACTING = 'EXTRACTING',
  SCANNING = 'SCANNING',
  SUCCESS = 'SUCCESS',
  SHUTDOWN = 'SHUTDOWN'
}
