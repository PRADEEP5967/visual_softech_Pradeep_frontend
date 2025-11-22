import { StudentPhoto } from './StudentPhoto';

export interface Student {
  id: number;
  name: string;
  age: number;
  address: string;
  state: string;
  phoneNumber: string;
  photo?: string;
  subjects?: string[];
  photos?: StudentPhoto[];
}

export interface StudentCreateDto {
  name: string;
  age: number;
  address: string;
  state: string;
  phoneNumber: string;
  subjects?: string[];
  photo?: File;
}

export interface StudentUpdateDto {
  name?: string;
  age?: number;
  address?: string;
  state?: string;
  phoneNumber?: string;
  subjects?: string[];
}