import { Text, type TextProps } from 'react-native';
import { globalStyles } from '../styles/global-styles';

interface Props extends TextProps {
    variant?: 'title' | 'subtitle' | 'body' | 'muted' | 'badge';
}

const ThemeText = ({ children, variant = 'body', style, ...rest }: Props) => {
    return (
        <Text
            style={[
                variant === 'title' && globalStyles.title,
                variant === 'subtitle' && globalStyles.subtitle,
                variant === 'body' && globalStyles.bodyText,
                variant === 'muted' && globalStyles.mutedText,
                variant === 'badge' && globalStyles.badgeText,
                style,
            ]}
            {...rest}
        >
            {children}
        </Text>
    );
};

export default ThemeText;