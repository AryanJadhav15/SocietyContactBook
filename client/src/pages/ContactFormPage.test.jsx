import { describe, expect, it } from 'vitest';
import { normalize } from './ContactFormPage.jsx';

describe('ContactFormPage normalize', () => {
  it('preserves null for empty or null experienceYears and workingSince', () => {
    const payload = normalize({
      categoryId: '6',
      subcategoryId: '27',
      personName: 'Dr. Amit Shah',
      gender: 'MALE',
      mobileNumber: '2343212345',
      alternateMobile: '',
      whatsappAvailable: true,
      status: 'ACTIVE',
      workTypeIds: ['4', '8'],
      serviceIds: [],
      workDetail: {
        experienceYears: null,
        workingSince: null,
        workingDays: []
      },
      medicalDetail: {
        specialization: 'Cardiologist',
        clinicName: 'ABC clinic'
      },
      flatAssociations: []
    });

    expect(payload.workDetail.experienceYears).toBeNull();
    expect(payload.workDetail.workingSince).toBeNull();
    expect(payload.categoryId).toBe(6);
    expect(payload.workTypeIds).toEqual([4, 8]);
  });

  it('converts numeric strings including 0 accurately', () => {
    const payload = normalize({
      categoryId: 1,
      subcategoryId: 1,
      personName: 'Sunita Patil',
      gender: 'FEMALE',
      mobileNumber: '9878345267',
      workTypeIds: [],
      serviceIds: [],
      workDetail: {
        experienceYears: '0',
        workingSince: '2020',
        workingDays: ['MONDAY']
      },
      flatAssociations: [{ flatId: '1', relationship: 'Maid', timing: '7:00 AM', remarks: '' }]
    });

    expect(payload.workDetail.experienceYears).toBe(0);
    expect(payload.workDetail.workingSince).toBe(2020);
    expect(payload.flatAssociations[0].flatId).toBe(1);
  });
});
