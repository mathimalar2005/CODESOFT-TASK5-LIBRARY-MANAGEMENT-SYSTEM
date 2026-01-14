
import React from 'react';
import { Book, BookStatus } from './types';

export const INITIAL_BOOKS: Book[] = [
  { id: '101', title: 'The Necronomicon', author: 'Abdul Alhazred', status: BookStatus.IN_VAULT },
  { id: '202', title: 'Digital Fortress', author: 'Dan Brown', status: BookStatus.IN_VAULT },
  { id: '303', title: 'Neuromancer', author: 'William Gibson', status: BookStatus.EXTRACTED },
  { id: '404', title: 'Snow Crash', author: 'Neal Stephenson', status: BookStatus.IN_VAULT },
  { id: '505', title: 'The King in Yellow', author: 'Robert W. Chambers', status: BookStatus.IN_VAULT },
];

export const ASCII_LOGO = `
    ___   ____  ________  __________    ________     _    _____   __  ____  ______
   /   | / __ \\/ ____/ / / /  _/ __ \\  / ____/ /    / |  / /   | / / / / / /_  __/
  / /| |/ /_/ / /   / /_/ // // / / / / /   / /    /  | / / /| |/ / / / /   / /   
 / ___ / _, _/ /___/ __  // // /_/ / / /___/ /___ / /|  / ___ / /_/ / /___/ /    
/_/  |_/_/ |_|\\____/_/ /_/___/_____/  \\____/_____/_/ |_/_/  |_|\\____/_____/_/     
                                                                                  
                 >> SECURE ARCHIVE MANAGEMENT SYSTEM v2.0.4 <<
`;

export const BOOT_SEQUENCE = [
  "SYSTEM INITIALIZING...",
  "CHECKING KERNEL INTEGRITY... OK",
  "MOUNTING ENCRYPTED VOLUMES... DONE",
  "ESTABLISHING SECURE HANDSHAKE... [####################] 100%",
  "LOADING ARCHIVE_VAULT.DB... 505 ENTRIES FOUND",
  "BYPASSING BIO-SECURITY... GRANTED",
  "WELCOME, OPERATOR."
];
