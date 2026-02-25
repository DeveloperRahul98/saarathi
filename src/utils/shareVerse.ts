import { RefObject } from 'react';
import { View } from 'react-native';
import { captureRef } from 'react-native-view-shot';
import * as Sharing from 'expo-sharing';
import * as FileSystem from 'expo-file-system';

export async function shareVerseCard(viewRef: RefObject<View | null>): Promise<void> {
  if (!viewRef.current) return;

  try {
    // Capture the view as a PNG
    const uri = await captureRef(viewRef, {
      format: 'png',
      quality: 1,
      result: 'tmpfile',
    });

    // Check if sharing is available
    const isAvailable = await Sharing.isAvailableAsync();
    if (!isAvailable) {
      // On web or unsupported platforms, copy to a known location
      const destUri = FileSystem.cacheDirectory + 'saarathi-verse.png';
      await FileSystem.copyAsync({ from: uri, to: destUri });
      return;
    }

    // Open native share sheet
    await Sharing.shareAsync(uri, {
      mimeType: 'image/png',
      dialogTitle: 'Share this verse',
    });
  } catch (error) {
    console.error('Failed to share verse card:', error);
  }
}
