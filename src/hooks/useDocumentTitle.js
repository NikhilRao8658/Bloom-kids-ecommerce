import { useEffect } from 'react'

export function useDocumentTitle(title) {
  useEffect(() => {
    document.title = title ? `${title} | LITTLE BLOOM` : 'LITTLE BLOOM — Little Styles, Big Smiles!'
  }, [title])
}
