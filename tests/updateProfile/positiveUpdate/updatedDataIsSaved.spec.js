import { test } from '../../_fixtures/fixtures';
// import { registerUser } from '../../../src/ui/actions/auth/registerUser';
import { UPDATE_PROFILE_FIELD_IDS } from '../../../src/ui/constants/updateProfileField';
import { generateNewUserData } from '../../../src/common/testData/generateNewUserData';

// test.beforeEach(async ({ registerPage, user, logger }) => {
//   await registerUser(registerPage, logger, user);
// });

test('Updated profile data is saved', async ({
  updateProfilePage,
  logger,
}) => {
  const newProfileData = generateNewUserData(logger);

  await updateProfilePage.open();
  await updateProfilePage.waitForFormLoaded();
  await updateProfilePage.fillUpdateProfileForm(newProfileData);
  await updateProfilePage.clickUpdateProfileButton();
  await updateProfilePage.assertUpdateProfileSuccess();

  await updateProfilePage.open();

  for (const fieldName of Object.keys(UPDATE_PROFILE_FIELD_IDS)) {
    await updateProfilePage.assertUpdateProfileFieldValue(
      fieldName,
      newProfileData[fieldName],
    );
  }
});
