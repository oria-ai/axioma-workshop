// Allow importing text files directly
declare module '*.txt' {
  const content: string;
  export default content;
} 