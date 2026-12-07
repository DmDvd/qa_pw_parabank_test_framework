import { test } from '../../_fixtures/fixtures';
// import { registerUser } from '../../../src/ui/actions/auth/registerUser';
import { generateNewUserData } from '../../../src/common/testData/generateNewUserData';

// test.beforeEach(async ({ registerPage, user, logger }) => {
//   await registerUser(registerPage, logger, user);
// });

test('Update your profile by providing correct details', async ({
  updateProfilePage,
  logger
}) => {
  await updateProfilePage.open();
  const updateProfile = await generateNewUserData(logger);
  await updateProfilePage.waitForFormLoaded();
  await updateProfilePage.fillUpdateProfileForm(updateProfile);
  await updateProfilePage.clickUpdateProfileButton();
  await updateProfilePage.assertUpdateProfileSuccess();
});
