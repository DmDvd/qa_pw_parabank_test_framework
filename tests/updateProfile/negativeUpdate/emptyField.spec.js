import { test } from '../../_fixtures/fixtures';
// import { registerUser } from '../../../src/ui/actions/auth/registerUser';
import * as errors from '../../../src/ui/constants/updateErrorMessages';

const testParameters = [
  { field: 'firstName', message: errors.FIRST_NAME_REQUIRED },
  { field: 'lastName', message: errors.LAST_NAME_REQUIRED },
  { field: 'address', message: errors.ADDRESS_REQUIRED },
  { field: 'city', message: errors.CITY_REQUIRED },
  { field: 'state', message: errors.STATE_REQUIRED },
  { field: 'zipCode', message: errors.ZIP_CODE_REQUIRED },
]

// test.beforeEach(async ({ registerPage, user, logger }) => {
//   await registerUser(registerPage, logger, user);
// });

testParameters.forEach(({ field, message }) => {
  test(`Update profile with empty ${field}`, async ({ 
    updateProfilePage, 
    user }) => {
    await updateProfilePage.open();
    await updateProfilePage.fillUpdateProfileForm(user);
    await updateProfilePage.fillField(field, '');
    await updateProfilePage.clickUpdateProfileButton();
    await updateProfilePage.assertFieldErrorMessage(field, message);
  });
});