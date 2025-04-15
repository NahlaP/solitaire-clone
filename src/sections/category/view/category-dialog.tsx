import { Dialog, DialogActions, DialogContent, DialogTitle, Stack, TextField, Button, Checkbox, FormControlLabel, Autocomplete } from '@mui/material';
import { LoadingButton } from '@mui/lab'; // Import LoadingButton
import { useEffect, useState } from 'react';
import { CATEGORYAPI } from 'src/types/official/category';
import awsAxios from 'src/utils/aws-axios';
import { z } from 'zod';
import { toast } from 'sonner';

interface Category {
  id: string;
  name: string;
  isParent: boolean;
  parentId: string;
}

interface CategoryDialogProps {
  open: boolean;
  editMode: boolean;
  currentCategory: Category | null;
  categories: Category[];
  onClose: () => void;
  onSave: (category: Category) => void;
}

// Define the validation schema using zod
const categorySchema = z
  .object({
    name: z.string().min(1, 'Name is required'),
    isParent: z.boolean(),
    parentId: z.string().optional(),
  })
  .superRefine((data, ctx) => {
    if (!data.isParent && !data.parentId) {
      ctx.addIssue({
        path: ['parentId'],
        message: 'Parent Category is required when not a parent',
        code: 'custom',
      });
    }
  });

export default function CategoryDialog({
  open,
  editMode,
  currentCategory,
  categories,
  onClose,
  onSave,
}: CategoryDialogProps) {
  const [localCategory, setLocalCategory] = useState<Category | null>(currentCategory);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(false); // State to track loading

  useEffect(() => {
    setLocalCategory(currentCategory);
    setErrors({});
  }, [currentCategory]);

  const validate = () => {
    const result = categorySchema.safeParse(localCategory);
    if (!result.success) {
      const fieldErrors: Record<string, string> = {};
      result.error.errors.forEach((error) => {
        if (error.path[0]) {
          fieldErrors[error.path[0] as string] = error.message;
        }
      });
      setErrors(fieldErrors);
      return false;
    }
    setErrors({});
    return true;
  };

  const handleSave = async () => {
    try {
      if (validate() && localCategory) {
        setLoading(true); // Start loading
        // Create new category
        if (!editMode) {
          const { data } = await awsAxios.post(CATEGORYAPI, {
            categoryName: localCategory.name,
            parentCategoryId: localCategory.isParent ? undefined : localCategory.parentId,
            userId: 'USER#admin123123', // Replace with actual user ID
          });

          if ('error' in data) {
            throw new Error(data.error);
          } else {
            toast.success('Category created successfully');
            onSave({
              id: data.categoryId,
              name: localCategory.name,
              isParent: data.parentCategoryId ? false : true,
              parentId: data.parentCategoryId || '',
            });
          }
        }
        // edit category
        if (editMode) {
          const { data } = await awsAxios.put(`${CATEGORYAPI}/${encodeURIComponent(localCategory.id)}`, {
            categoryName: localCategory.name,
            parentCategoryId: localCategory.isParent ?  undefined: localCategory.parentId,
            // TODO - ADD user ID
            userId: 'USER#admin123123', // Replace with actual user ID
          });

          if ('error' in data) {
            throw new Error(data.error);
          } else {
            toast.success('Category updated successfully');
            onSave({
              id: localCategory.id,
              name: localCategory.name,
              isParent: data.parentCategoryId ? false : true,
              parentId: data.parentCategoryId || '',
            });
          }

          
        }
      } else {
        throw new Error('Validation failed');
      }
    } catch (error) {
      setErrors({ name: 'Failed to save category' });
    } finally {
      setLoading(false); // Stop loading
    }
  };

  return (
    <Dialog open={open} onClose={onClose}>
      <DialogTitle>{editMode ? 'Edit Category' : 'Add Category'}</DialogTitle>
      <DialogContent sx={{ width: 400 }}>
        <Stack spacing={2} pt={1}>
          <TextField
            label="Name"
            value={localCategory?.name || ''}
            onChange={(e) => setLocalCategory({ ...localCategory!, name: e.target.value })}
            fullWidth
            error={!!errors.name}
            helperText={errors.name}
          />
          <FormControlLabel
            control={
              <Checkbox
                checked={localCategory?.isParent || false}
                onChange={(e) => setLocalCategory({ ...localCategory!, isParent: e.target.checked })}
              />
            }
            label="Is Parent"
          />
          {!localCategory?.isParent && (
            <Autocomplete
              options={categories.filter((category) => category.isParent)}
              getOptionLabel={(option) => option.name}
              value={categories.find((category) => category.id === localCategory?.parentId) || null}
              onChange={(event, newValue) => {
                setLocalCategory({ ...localCategory!, parentId: newValue?.id || '' });
              }}
              renderInput={(params) => (
                <TextField
                  {...params}
                  label="Parent Category"
                  fullWidth
                  error={!!errors.parentId}
                  helperText={errors.parentId}
                />
              )}
            />
          )}
        </Stack>
      </DialogContent>
      <DialogActions>
        <Button onClick={onClose}>Cancel</Button>
        <LoadingButton
          onClick={handleSave}
          variant="contained"
          color="primary"
          loading={loading} // Show loading spinner
        >
          Save
        </LoadingButton>
      </DialogActions>
    </Dialog>
  );
}