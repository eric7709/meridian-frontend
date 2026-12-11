'use client';

import { useMutation } from '@tanstack/react-query';
import { toast } from 'sonner';
import type { OnlinePaymentInitResponse } from '@/features/feePayment/hooks/useOnlinePayment';
import { apiPath } from '@/features/common/utils';
import axiosInstance from '@/shared/utils/axiosInstance';
import { getErrorMessage } from '@/shared/utils/apiError';

export default function RetryPaymentButton({ reference }: { reference: string }) {
  const retry = useMutation({
    mutationFn: async () => (await axiosInstance.post<OnlinePaymentInitResponse>(apiPath(`/fees/online/retry/${reference}`))).data,
    onSuccess: (data) => { window.location.href = data.authorizationUrl; },
    onError: (error) => toast.error(getErrorMessage(error, 'Could not retry the payment.')),
  });
  return (
    <button type="button" disabled={retry.isPending || retry.isSuccess} onClick={() => retry.mutate()} className="cursor-pointer rounded-lg bg-[#2F5BEA] px-4 py-2 text-xs font-bold text-white disabled:opacity-60">
      {retry.isPending ? 'Please wait…' : 'Try again'}
    </button>
  );
}
