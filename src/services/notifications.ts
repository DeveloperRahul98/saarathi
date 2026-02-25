import * as Notifications from 'expo-notifications';
import { Platform } from 'react-native';

// Configure how notifications appear when app is in foreground
Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowAlert: true,
    shouldPlaySound: false,
    shouldSetBadge: false,
  }),
});

export async function requestPermissions(): Promise<boolean> {
  const { status: existing } = await Notifications.getPermissionsAsync();
  if (existing === 'granted') return true;

  const { status } = await Notifications.requestPermissionsAsync();
  return status === 'granted';
}

// Parse "HH:MM" to { hour, minute }
function parseTime(time: string): { hour: number; minute: number } {
  const [hour, minute] = time.split(':').map(Number);
  return { hour, minute };
}

export async function scheduleDailyNotifications(
  morningTime: string,
  eveningTime: string,
  streakReminder: boolean,
): Promise<void> {
  // Cancel all existing scheduled notifications first
  await Notifications.cancelAllScheduledNotificationsAsync();

  const morning = parseTime(morningTime);
  const evening = parseTime(eveningTime);

  // Morning verse reminder
  await Notifications.scheduleNotificationAsync({
    content: {
      title: 'Good Morning!',
      body: "Your daily verse from the Gita is waiting for you.",
      data: { screen: 'wisdom' },
    },
    trigger: {
      type: Notifications.SchedulableTriggerInputTypes.DAILY,
      hour: morning.hour,
      minute: morning.minute,
    },
  });

  // Evening reflection reminder
  await Notifications.scheduleNotificationAsync({
    content: {
      title: 'Time to Reflect',
      body: "Take a moment to write in your journal today.",
      data: { screen: 'journal' },
    },
    trigger: {
      type: Notifications.SchedulableTriggerInputTypes.DAILY,
      hour: evening.hour,
      minute: evening.minute,
    },
  });

  // Streak reminder at 6 PM
  if (streakReminder) {
    await Notifications.scheduleNotificationAsync({
      content: {
        title: "Don't Break Your Streak!",
        body: "Chat with Saarathi today to keep your streak going.",
        data: { screen: 'chat' },
      },
      trigger: {
        type: Notifications.SchedulableTriggerInputTypes.DAILY,
        hour: 18,
        minute: 0,
      },
    });
  }
}

export async function cancelAllNotifications(): Promise<void> {
  await Notifications.cancelAllScheduledNotificationsAsync();
}

export function addNotificationResponseListener(
  callback: (response: Notifications.NotificationResponse) => void,
) {
  return Notifications.addNotificationResponseReceivedListener(callback);
}
