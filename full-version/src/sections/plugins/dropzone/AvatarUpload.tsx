'use client';

// @mui
import Button from '@mui/material/Button';

// @third-party
import { useForm, SubmitHandler } from 'react-hook-form';

// @project
import PresentationCard from '@/components/cards/PresentationCard';
import AvatarUpload from '@/components/third-party/dropzone/AvatarUpload';

interface AvatarFormInput {
  avatar: File | null;
}

/***************************  DROPZONE - AVATAR UPLOAD  ***************************/

export default function AvatarUploadDropzone() {
  const { control, handleSubmit, reset } = useForm<AvatarFormInput>({ defaultValues: { avatar: null } });

  const onAvatarSubmit: SubmitHandler<AvatarFormInput> = (data) => {
    console.log(data);
    reset();
  };

  return (
    <PresentationCard title="Drop Zone: Upload Avatar">
      <form onSubmit={handleSubmit(onAvatarSubmit)}>
        <AvatarUpload control={control} showDiscardAction />
        <Button variant="contained" type="submit" sx={{ mt: 5 }}>
          Submit
        </Button>
      </form>
    </PresentationCard>
  );
}
