import Dexie, { Table } from 'dexie';
import { NotesData } from '@shared/types/types';

export class NotesDB extends Dexie {
  notes!: Table<NotesData, string>;

  constructor() {
    super('NotesDatabase');
    this.version(1).stores({
      notes: 'id, title, updatedAt',
    });
  }
}

export const db = new NotesDB();
