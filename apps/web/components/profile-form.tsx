'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { X } from 'lucide-react';
import type { UpdateProfileInput } from '@job-hunt-copilot/shared';
import { useFieldArray, useForm } from 'react-hook-form';
import { FormField } from '@/components/form-field';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import {
  profileFormSchema,
  toFormValues,
  updateProfile,
  type Profile,
  type ProfileFormValues,
} from '@/lib/profile';

export function ProfileForm({ profile }: { profile: Profile }) {
  const queryClient = useQueryClient();

  const {
    register,
    control,
    handleSubmit,
    reset,
    formState: { errors, isDirty },
  } = useForm<ProfileFormValues, unknown, UpdateProfileInput>({
    resolver: zodResolver(profileFormSchema),
    defaultValues: toFormValues(profile),
  });

  const { fields, append, remove } = useFieldArray({ control, name: 'skills' });

  const mutation = useMutation({
    mutationFn: updateProfile,
    onSuccess: (saved) => {
      queryClient.setQueryData(['profile'], saved);
      reset(toFormValues(saved));
    },
  });

  return (
    <form
      onSubmit={handleSubmit((values) => mutation.mutate(values))}
      noValidate
      className="flex flex-col gap-6 rounded-xl border bg-card p-6"
    >
      <FormField
        label="Headline"
        placeholder="Frontend developer"
        error={errors.headline?.message}
        {...register('headline')}
      />

      <div className="flex flex-col gap-2">
        <Label htmlFor="summary">Summary</Label>
        <Textarea
          id="summary"
          aria-invalid={errors.summary ? true : undefined}
          aria-describedby={errors.summary ? 'summary-error' : undefined}
          {...register('summary')}
        />
        {errors.summary && (
          <p id="summary-error" className="text-sm text-destructive">
            {errors.summary.message}
          </p>
        )}
      </div>

      <fieldset className="flex flex-col gap-2">
        <legend className="mb-2 text-sm font-medium">Skills</legend>

        {fields.length === 0 && (
          <p className="text-sm text-muted-foreground">No skills added yet.</p>
        )}

        {fields.map((field, index) => (
          <div key={field.id} className="flex flex-col gap-1">
            <div className="flex gap-2">
              <Input
                aria-label={`Skill ${index + 1}`}
                aria-invalid={errors.skills?.[index] ? true : undefined}
                {...register(`skills.${index}.value`)}
              />
              <Button
                type="button"
                variant="ghost"
                size="icon"
                className="size-10 shrink-0"
                aria-label={`Remove skill ${index + 1}`}
                onClick={() => remove(index)}
              >
                <X />
              </Button>
            </div>
            {errors.skills?.[index] && (
              <p className="text-sm text-destructive">
                {errors.skills[index].message}
              </p>
            )}
          </div>
        ))}

        {errors.skills?.root && (
          <p className="text-sm text-destructive">
            {errors.skills.root.message}
          </p>
        )}

        <Button
          type="button"
          variant="outline"
          className="self-start"
          onClick={() => append({ value: '' })}
        >
          Add skill
        </Button>
      </fieldset>

      {mutation.isError && (
        <p role="alert" className="text-sm text-destructive">
          {mutation.error.message}
        </p>
      )}

      <div className="flex items-center gap-4">
        <Button type="submit" disabled={mutation.isPending}>
          {mutation.isPending ? 'Saving...' : 'Save profile'}
        </Button>
        {mutation.isSuccess && !isDirty && (
          <p role="status" className="text-sm text-muted-foreground">
            Saved
          </p>
        )}
      </div>
    </form>
  );
}
