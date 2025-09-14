import { ChangeEvent, ReactNode } from 'react';

export interface ChildrenProps {
  children: ReactNode;
}

export interface UserState {
  email: string;
  password: string;
}

export type SignIn = (newUser: UserState, callback: () => void) => void;

export type SignOut = (callback: () => void) => void;

export interface Value {
  user: UserState | null;
  signIn: SignIn;
  signOut: SignOut;
}

export interface SuspenseProviderProps {
  children: ReactNode;
  fallback?: ReactNode;
}

export interface ChildrenProps {
  children: ReactNode;
}

export interface ErrorBoundaryProps {
  children: ReactNode;
}

export interface ErrorBoundaryState {
  hasError: boolean;
}

export interface NotesData {
  id: string;
  title: string;
  textValue: string;
  updatedAt: Date | null;
}

export type AddNote = (note: NotesData | null) => Promise<void>;

export interface NotesContextValue {
  noteData: NotesData[];
  activeNote: NotesData | null;
  isEditing: boolean;
  addNote: AddNote;
  selectNote: (id: string) => void;
  handleTitleChange: (event: ChangeEvent<HTMLInputElement>) => void;
  handleTextValueChange: (val?: string) => void;
  handleEditClick: () => void;
  newNoteValue: NotesData | null;
  updateNote: (id: string, content: Partial<NotesData>) => void;
  deleteNote: (id: string) => void;
  clearNote: () => void;
}
