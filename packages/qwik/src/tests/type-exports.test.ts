import { describe, expect, it } from 'vitest'
import { parseDate } from '../components/date-picker/index.ts'
import type {
  ClipboardValueChangeDetails,
  DateValue,
  DatePickerDateRangePreset,
  DatePickerDateView,
  DatePickerValueTextRenderProps,
  DialogFocusOutsideEvent,
  DialogInteractOutsideEvent,
  DialogPointerDownOutsideEvent,
  FileUploadFileError,
  FileUploadFileMimeType,
  FileUploadFileValidateDetails,
  ScrollAreaScrollToEdge,
  ScrollAreaScrollbarState,
  DateInputPlaceholderChangeDetails,
  ImageCropperRect,
  QrCodeValueChangeDetails,
  SelectIntlTranslations,
  SelectPositioningOptions,
  SelectScrollToIndexDetails,
  SelectSelectionDetails,
  StepInvalidDetails,
  TourElementIds,
  TourIntlTranslations,
  TourScrollToTargetDetails,
  TourStepActionFn,
  TourStepActionType,
  TourStepEffectCleanup,
} from '../index.ts'
import type { Clipboard } from '../components/clipboard/index.ts'
import type { DatePicker } from '../components/date-picker/index.ts'
import type { Dialog } from '../components/dialog/index.ts'
import type { FileUpload } from '../components/file-upload/index.ts'
import type { ScrollArea } from '../components/scroll-area/index.ts'
import type { DateInput } from '../components/date-input/index.ts'
import type { ImageCropper } from '../components/image-cropper/index.ts'
import type { QrCode } from '../components/qr-code/index.ts'
import type { Select } from '../components/select/index.ts'
import type { Steps } from '../components/steps/index.ts'

// Compile-time guards (checked by `tsc`): every type below must be exported
// both flat (aliased) and through the component namespace.
type Exported = [
  ClipboardValueChangeDetails,
  Clipboard.ValueChangeDetails,
  DateValue,
  DatePicker.DateValue,
  DatePickerDateRangePreset,
  DatePicker.DateRangePreset,
  DatePickerDateView,
  DatePicker.DateView,
  DatePickerValueTextRenderProps,
  DatePicker.ValueTextRenderProps,
  DialogFocusOutsideEvent,
  Dialog.FocusOutsideEvent,
  DialogInteractOutsideEvent,
  Dialog.InteractOutsideEvent,
  DialogPointerDownOutsideEvent,
  Dialog.PointerDownOutsideEvent,
  FileUploadFileError,
  FileUpload.FileError,
  FileUploadFileMimeType,
  FileUpload.FileMimeType,
  FileUploadFileValidateDetails,
  FileUpload.FileValidateDetails,
  ScrollAreaScrollToEdge,
  ScrollArea.ScrollToEdge,
  ScrollAreaScrollbarState,
  ScrollArea.ScrollbarState,
  DateInputPlaceholderChangeDetails,
  DateInput.PlaceholderChangeDetails,
  ImageCropperRect,
  ImageCropper.Rect,
  QrCodeValueChangeDetails,
  QrCode.ValueChangeDetails,
  SelectIntlTranslations,
  Select.IntlTranslations,
  SelectPositioningOptions,
  Select.PositioningOptions,
  SelectScrollToIndexDetails,
  Select.ScrollToIndexDetails,
  SelectSelectionDetails,
  Select.SelectionDetails,
  StepInvalidDetails,
  Steps.InvalidDetails,
  TourElementIds,
  TourIntlTranslations,
  TourScrollToTargetDetails,
  TourStepActionFn,
  TourStepActionType,
  TourStepEffectCleanup,
]

describe('type exports', () => {
  it('compiles', () => {
    const marker: Exported | undefined = undefined
    expect(marker).toBeUndefined()
    expect(typeof parseDate).toBe('function')
  })
})
