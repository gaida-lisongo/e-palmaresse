export interface Province {
    _id: string;
    designation: string;
    slug: string;
    createdAt: Date;
    updatedAt: Date;
}

export type CreateProvinceInput = Omit<Province, '_id' | 'createdAt' | 'updatedAt' | 'slug'>;