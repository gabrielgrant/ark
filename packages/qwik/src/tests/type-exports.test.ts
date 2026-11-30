import { describe, expect, it } from 'vitest'
import type {
  ClipboardValueChangeDetails,
  DateInputPlaceholderChangeDetails,
  ImageCropperRect,
  QrCodeValueChangeDetails,
  SelectIntlTranslations,
  SelectPositioningOptions,
  SelectScrollToIndexDetails,
  SelectSelectionDetails,
  StepsInvalidDetails,
  TourElementIds,
  TourIntlTranslations,
  TourScrollToTargetDetails,
  TourStepActionFn,
  TourStepActionType,
  TourStepEffectCleanup,
} from '../index.ts'
import type { Clipboard } from '../components/clipboard/index.ts'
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
  StepsInvalidDetails,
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
  })
})
