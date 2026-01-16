import styles from './Button.module.scss';
import { getStyle } from '../../helper/getStyle';
import { Ellipsis } from 'lucide-react';

export const Button = ({
  children,
  className,
  color, //primary | secondary | outline | transparent | disabled
  circle, //boolean
  cta, //boolean
  loading, //boolean
  disabled,//boolean
  underline,
  ...otherProps
}) => {
   const isDisabled = Boolean(disabled || loading || color === 'disabled');

  const colorClasses = {
    primary: styles.primary,
    secondary: styles.secondary,
    outline: styles.outline,
    transparent: styles.transparent,
    disabled: styles.disabled
  }

  const mode = {
    [styles.circle]: circle,
    [styles.cta]: cta,
  }

  const additional = [
    colorClasses[color],
    className
  ]

  const showUnderline =
    Boolean(underline) &&
    !disabled &&
    !cta &&
    (color === 'primary' || color === 'outline');


 return (
    <button
      {...otherProps}
      disabled={isDisabled}
      className={getStyle(styles.button, mode, additional)}
    >
      {loading ? <Ellipsis className={styles.loader} /> : children}
      {showUnderline && <span className={styles.underLine} />}

    </button>
  );
}