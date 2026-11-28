import './styles.css';

const snowflakes = Array.from({ length: 36 }, (_, index) => ({
  left: `${(index * 37) % 100}%`,
  duration: `${8 + (index % 8) * 1.5}s`,
  delay: `-${(index % 13) * 1.2}s`,
  size: `${10 + (index % 5) * 3}px`,
  drift: `${(index % 2 === 0 ? 1 : -1) * (20 + (index % 6) * 10)}px`,
}));

export default function Snowfall() {
  return (
    <div className='snowfall' aria-hidden='true'>
      {snowflakes.map((snowflake, index) => (
        <span
          className='snowfall-flake'
          key={index}
          style={{
            left: snowflake.left,
            animationDuration: snowflake.duration,
            animationDelay: snowflake.delay,
            fontSize: snowflake.size,
            '--drift': snowflake.drift,
          }}
        >
          ❄
        </span>
      ))}
    </div>
  );
}
