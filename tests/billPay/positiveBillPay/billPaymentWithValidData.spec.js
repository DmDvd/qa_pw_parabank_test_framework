import { test } from '../../_fixtures/fixtures';
// import { registerUser } from '../../../src/ui/actions/auth/registerUser';
import { generateNewPayeeData } from '../../../src/common/testData/generateNewPayeeData';

let fromAccount;

test.beforeEach(async ({ registerPage, openAccountPage, user, logger }) => {
  // await registerUser(registerPage, logger, user );
  await openAccountPage.open();
  fromAccount = await openAccountPage.getFirstFromAccount();
});

test('Bill pay with valid data', async ({
  billPayPage, logger
}) => {
  await billPayPage.open();
  const newBillPay = await generateNewPayeeData(logger);
  await billPayPage.fillBillPayForm(newBillPay);
  await billPayPage.clickSendPaymentButton();
  await billPayPage.assertBillPayComplete();
  await billPayPage.assertBillPayDetails(newBillPay.name, 
    newBillPay.amount, 
    fromAccount);
});
