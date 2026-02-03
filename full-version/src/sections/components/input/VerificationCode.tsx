// @mui
import FormHelperText from '@mui/material/FormHelperText';
import InputLabel from '@mui/material/InputLabel';

// @third-party
import { useForm } from 'react-hook-form';

// @project
import CodeVerification from '@/components/CodeVerification';
import MainCard from '@/components/MainCard';

interface OtpFormInput {
  otp: string;
}

/***************************  INPUT - VARIFICATION CODE  ***************************/

export default function VarificationCode() {
  const { control: otpControl } = useForm<OtpFormInput>();

  return (
    <MainCard>
      <InputLabel>Verification Code</InputLabel>
      <CodeVerification control={otpControl} />
      <FormHelperText>This is a hint text to help user.</FormHelperText>
    </MainCard>
  );
}
