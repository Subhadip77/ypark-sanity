import type {
  DocumentActionComponent,
  DocumentActionsResolver,
  NewDocumentOptionsResolver,
} from 'sanity'
import {singletonTypes} from '../structure/singletons'

const isSingleton = (type: string) => (singletonTypes as readonly string[]).includes(type)

const withClaimsGate = (publish: DocumentActionComponent): DocumentActionComponent => {
  const gated: DocumentActionComponent = (props) => {
    const result = publish(props)
    if (!result) return null
    const reviewed = (props.draft ?? props.published)?.claimsReviewed === true
    if (reviewed) return result
    return {...result, disabled: true, title: 'Tick "Claims reviewed" to publish'}
  }
  return gated
}

export const documentActions: DocumentActionsResolver = (prev, {schemaType}) => {
  if (isSingleton(schemaType)) {
    return prev.filter((action) => action.action !== 'delete' && action.action !== 'duplicate')
  }
  if (schemaType === 'post') {
    return prev.map((action) => (action.action === 'publish' ? withClaimsGate(action) : action))
  }
  return prev
}

export const newDocumentOptions: NewDocumentOptionsResolver = (prev) =>
  prev.filter((item) => !isSingleton(item.templateId))
