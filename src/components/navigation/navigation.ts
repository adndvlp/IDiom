import {usePluginData} from '@docusaurus/useGlobalData';
import type {NavigationIndex} from '../../domain/navigation/types.mts';
import {messagesFor} from '../../domain/localization/messages.mts';

export function useNavigation() {
  return usePluginData('idiom-navigation') as NavigationIndex;
}

export function useNavigationText() {
  return messagesFor(useNavigation().locale);
}
