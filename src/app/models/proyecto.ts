export interface Proyecto {
  name: string;
  value: number;
  description?: string;
  functionality?: string;
  pictures?: string[];
  links?: { linkName: string; url: string }[];
  componente?: string;
}
