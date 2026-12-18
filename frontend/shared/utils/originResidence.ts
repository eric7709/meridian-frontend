/**
 * Origin and residence details collected for every staff member and student.
 * All of these are mandatory when registering (the server enforces the same rule).
 */
export interface OriginResidenceValues {
  nationality: string;
  stateOfOrigin: string;
  lgaOfOrigin: string;
  hometown: string;
  placeOfBirth: string;
  religion: string;
  homeAddress: string;
  residentialCity: string;
  residentialLga: string;
  residentialState: string;
}

export const emptyOriginResidence = (): OriginResidenceValues => ({
  nationality: 'Nigerian', stateOfOrigin: '', lgaOfOrigin: '', hometown: '', placeOfBirth: '', religion: '',
  homeAddress: '', residentialCity: '', residentialLga: '', residentialState: '',
});

/** Turns a saved record (every field optional) into form values. */
export const originResidenceFrom = (row: Partial<Record<keyof OriginResidenceValues, string | undefined | null>>): OriginResidenceValues => ({
  nationality: row.nationality ?? '', stateOfOrigin: row.stateOfOrigin ?? '', lgaOfOrigin: row.lgaOfOrigin ?? '',
  hometown: row.hometown ?? '', placeOfBirth: row.placeOfBirth ?? '', religion: row.religion ?? '',
  homeAddress: row.homeAddress ?? '', residentialCity: row.residentialCity ?? '', residentialLga: row.residentialLga ?? '',
  residentialState: row.residentialState ?? '',
});

/** Trims every value so the payload never carries stray whitespace. */
export const trimOriginResidence = (values: OriginResidenceValues): OriginResidenceValues => ({
  nationality: values.nationality.trim(), stateOfOrigin: values.stateOfOrigin.trim(), lgaOfOrigin: values.lgaOfOrigin.trim(),
  hometown: values.hometown.trim(), placeOfBirth: values.placeOfBirth.trim(),
  religion: values.religion.trim(), homeAddress: values.homeAddress.trim(), residentialCity: values.residentialCity.trim(),
  residentialLga: values.residentialLga.trim(), residentialState: values.residentialState.trim(),
});

const REQUIRED_MESSAGES: Record<keyof OriginResidenceValues, string> = {
  nationality: 'Nationality is required.',
  stateOfOrigin: 'Select the state of origin.',
  lgaOfOrigin: 'Local government area of origin is required.',
  hometown: 'Hometown (town or village of origin) is required.',
  placeOfBirth: 'Place of birth is required.',
  religion: 'Select a religion.',
  homeAddress: 'Residential address is required.',
  residentialCity: 'City or town of residence is required.',
  residentialLga: 'Local government area of residence is required.',
  residentialState: 'Select the state of residence.',
};

/** Returns an error message per empty field; an empty object means everything is filled in. */
export function validateOriginResidence(values: OriginResidenceValues): Record<string, string> {
  const errors: Record<string, string> = {};
  (Object.keys(REQUIRED_MESSAGES) as (keyof OriginResidenceValues)[]).forEach((key) => {
    if (!values[key].trim()) errors[key] = REQUIRED_MESSAGES[key];
  });
  return errors;
}
